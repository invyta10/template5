const LocationSection = () => {
  return (
    <section className="section location">
      <h2>The location</h2>
      <div className="location-map">
        <iframe
          title="Udaipur, Rajasthan, India"
          src="https://www.google.com/maps?q=Udaipur,%20Rajasthan,%20India&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="location-signoff">
        <p>See you soon!</p>
        <p className="names">Sneh and Sakshi</p>
        <p className="heart">♡</p>
      </div>
    </section>
  );
};

export default LocationSection;
