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
            <p className="meta-value">Paris</p>
            <p className="meta-label">place</p>
          </div>
        </div>
        <div className="hero-title">
          <p className="hero-names">Olivia &amp; James</p>
          <h1>Things to know before we go!</h1>
          <p className="hero-subtitle">Get ready for our Paris adventure!</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
