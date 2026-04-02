const HeroSection = () => {
  return (
    <section className="section hero">
      <div className="hero-content">
        <div className="hero-meta">
          <div>
            <p className="meta-value">01.09.2027</p>
            <p className="meta-label">date</p>
          </div>
          <span className="meta-divider" />
          <div>
            <p className="meta-value">Udaipur</p>
            <p className="meta-label">place</p>
          </div>
        </div>
        <div className="hero-title">
          <p className="hero-names">Sneh &amp; Sakshi</p>
          <h1>Things to know before we go!</h1>
          <p className="hero-subtitle">Get ready for our Udaipur wedding celebration!</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
