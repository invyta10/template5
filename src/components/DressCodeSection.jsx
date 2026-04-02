const DressCodeSection = () => {
  return (
    <section className="section dresscode">
      <h2>Dress code</h2>
      <p className="dress-intro">
        We would be very happy if your outfit reflects the spirit of our Indian
        wedding — festive traditional or elegant formal
      </p>

      <div className="dress-images">
        <div className="dress-main" />

        <div className="dress-steps">
          <div className="dress-step">
            <div className="step-media dress-card dress-left" />
            <div className="step-content">
              <div className="arrow-note arrow-right">
                <span>soft pastels</span>
                <span>for women</span>
              </div>
            </div>
          </div>

          <div className="dress-step step-flip">
            <div className="step-content">
              <div className="arrow-note arrow-left">
                <span>black tux</span>
                <span>for men</span>
              </div>
            </div>
            <div className="step-media dress-card dress-right" />
          </div>

          <div className="dress-step">
            <div className="step-media dress-card dress-men" />
            <div className="step-content">
              <div className="arrow-note arrow-right">
                <span>Celebration</span>
                <span>Reception</span>
              </div>
            </div>
          </div>

          <div className="dress-step step-image-only">
            <div className="step-content" />
            <div className="step-media dress-card dress-couple" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DressCodeSection;
