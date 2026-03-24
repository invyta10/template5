const HeroSection = () => {
  return (
    <section className="section hero">
      <div className="hero-content">
        <div className="hero-meta">
          <div>
            <p className="meta-value">01.09.2025</p>
            <p className="meta-label">date</p>
          </div>
          <span className="meta-divider" />
          <div>
            <p className="meta-value">Amalfi</p>
            <p className="meta-label">place</p>
          </div>
        </div>
        <div className="hero-title">
          <p className="hero-names">Bethany &amp; Ted</p>
          <h1>Things to know before we go!</h1>
          <p className="hero-subtitle">Get ready for our Italian adventure!</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
