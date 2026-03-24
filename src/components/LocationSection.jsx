const LocationSection = () => {
  return (
    <section className="section location">
      <h2>The location</h2>
      <div className="location-map">
        <iframe
          title="Anantara Convento di Amalfi Grand Hotel"
          src="https://www.google.com/maps?q=Anantara%20Convento%20di%20Amalfi%20Grand%20Hotel&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="location-signoff">
        <p>See you soon!</p>
        <p className="names">Bethany and Ted</p>
        <p className="heart">♡</p>
      </div>
    </section>
  );
};

export default LocationSection;
