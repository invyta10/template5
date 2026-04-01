const LocationSection = () => {
  return (
    <section className="section location">
      <h2>The location</h2>
      <div className="location-map">
        <iframe
          title="Chateau Belle Rose, Paris, France"
          src="https://www.google.com/maps?q=Chateau%20Belle%20Rose,%20Paris,%20France&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="location-signoff">
        <p>See you soon!</p>
        <p className="names">Olivia and James</p>
        <p className="heart">♡</p>
      </div>
    </section>
  );
};

export default LocationSection;
