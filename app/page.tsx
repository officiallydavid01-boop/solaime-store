
const categories = [
  {
    number: "01",
    name: "Luxury Wigs",
    description: "Find your perfect crown.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=85",
    link: "#shop",
  },
  {
    number: "02",
    name: "Hair Extensions",
    description: "Length, volume and elegance.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=85",
    link: "#shop",
  },
  {
    number: "03",
    name: "Beauty Essentials",
    description: "Your beauty, beautifully cared for.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=85",
    link: "#shop",
  },
];

export default function HomePage() {
  return (
    <main>
      <div className="announcement">
        A NEW STANDARD OF BEAUTY · WELCOME TO SOLAIME
      </div>


<header className="lux-header">
  <a href="#" className="lux-logo" aria-label="SOLAIME home">
    <img
      src="/solaime-logo.png"
      alt="SOLAIME Salon and Brand"
    />
  </a>

  <nav className="lux-nav" aria-label="Main navigation">
    <a href="#" className="active">Home</a>
    <a href="#shop">Shop</a>
    <a href="#collections">Collections</a>
    <a href="#story">Our Story</a>
    <a href="#contact">Contact</a>
  </nav>

  <div className="lux-actions">
    <a href="#shop" className="lux-bag" aria-label="Explore the shop">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </svg>
      <span>SHOP</span>
    </a>

    <details className="lux-mobile-menu">
      <summary aria-label="Toggle navigation menu">
        <span></span>
        <span></span>
      </summary>

      <nav aria-label="Mobile navigation">
        <a href="#">Home</a>
        <a href="#shop">Shop</a>
        <a href="#collections">Collections</a>
        <a href="#story">Our Story</a>
        <a href="#contact">Contact</a>
      </nav>
    </details>
  </div>
</header>


      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">
            THE ART OF BEAUTY
          </span>

          <h1>
            Beauty,
            <br />
            <em>Refined.</em>
            <br />
            Confidence,
            <br />
            Redefined.
          </h1>

          <p>
            Discover exceptional hair, luxurious wigs
            and beauty essentials curated for the
            woman who knows her worth.
          </p>

          <div className="hero-buttons">
            <a href="#shop" className="primary-button">
              Explore Collection <span>↗</span>
            </a>

            <a href="#story" className="text-link">
              Discover SOLAIME
            </a>
          </div>

          <div className="hero-note">
            <span>01 / 03</span>
            <span>AN EXPRESSION OF ELEGANCE</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=90"
            alt="Elegant beauty portrait"
          />

          <div className="hero-image-caption">
            <span>THE SOLAIME WOMAN</span>
            <span>EFFORTLESSLY ELEGANT.</span>
          </div>

          <div className="hero-image-mark">S.</div>
        </div>

        <div className="hero-side-text">
          BEAUTY IS AN EXPERIENCE
        </div>
      </section>

      <section className="intro-strip">
        <p>
          MORE THAN BEAUTY. <em>IT'S YOUR SIGNATURE.</em>
        </p>
      </section>

      <section className="section categories" id="collections">
        <div className="section-heading">
          <div>
            <span className="section-label">
              DISCOVER SOLAIME
            </span>
            <h2 className="section-title">
              Explore our <em>world.</em>
            </h2>
          </div>

          <a href="#shop" className="secondary-button">
            View All Categories ↗
          </a>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href={category.link}
              className="category-card"
              key={category.number}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                />
                <span className="category-number">
                  {category.number}
                </span>
                <span className="category-arrow">↗</span>
              </div>

              <div className="category-info">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1000&q=85"
            alt="Beauty and elegance"
          />
        </div>

        <div className="story-content">
          <span className="section-label">
            THE SOLAIME EXPERIENCE
          </span>

          <h2>
            Elegance isn't
            <br />
            worn. It's <em>felt.</em>
          </h2>

          <p>
            At SOLAIME, we believe beauty is deeply
            personal. Every detail matters, every
            choice tells a story, and every woman
            deserves to feel exceptional.
          </p>

          <a href="#contact" className="primary-button">
            Discover Our Story ↗
          </a>
        </div>
      </section>

      <section className="closing-banner" id="shop">
        <span>YOUR BEAUTY. YOUR EXPRESSION.</span>
        <h2>
          Make every look
          <br />
          <em>unforgettable.</em>
        </h2>
        <a href="#contact" className="secondary-button">
          Explore SOLAIME ↗
        </a>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div>
            <a href="#" className="logo footer-logo">
              SOLAIME<span>.</span>
              <small>HAIR & BEAUTY</small>
            </a>
            <p>
              An expression of beauty, confidence
              and timeless elegance.
            </p>
          </div>

          <div className="footer-links">
            <h4>EXPLORE</h4>
            <a href="#">Home</a>
            <a href="#shop">Shop</a>
            <a href="#collections">Collections</a>
            <a href="#story">Our Story</a>
          </div>

          <div className="footer-links">
            <h4>INFORMATION</h4>
            <a href="#contact">Contact</a>
            <a href="#contact">Delivery</a>
            <a href="#contact">FAQs</a>
            <a href="#contact">Privacy Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SOLAIME. ALL RIGHTS RESERVED.</span>
          <span>MADE WITH ELEGANCE.</span>
        </div>
      </footer>
    </main>
  );
}
