const TimelineSection = () => {
  return (
    <section className="section timeline">
      <h2>Event timeline</h2>
      <div className="timeline-card">
        <div className="timeline-day">
          <h3>August 31st</h3>
          <ul>
            <li>
              <span className="time">8 AM</span>
              <span className="detail">Mehendi time · get your henna done</span>
            </li>
             <li>
              <span className="time">10 AM</span>
              <span className="detail">Mandap ceremony · blessings and rituals</span>
            </li>
            <li>
              <span className="time">1 PM</span>
              <span className="detail">Haldi ceremony · turmeric blessings and fun photos</span>
            </li>
            <li>
              <span className="time">6 PM</span>
              <span className="detail">Sangeet night · music, dance, and dinner</span>
            </li>
            <li>
              <span className="time">9 PM</span>
              <span className="detail">Family meet &amp; blessing ceremony</span>
            </li>
          </ul>
        </div>
        <div className="timeline-day">
          <h3>September 1st</h3>
          <ul>
            <li>
              <span className="time">4 PM</span>
              <span className="detail">Baraat arrival · groom&apos;s procession</span>
            </li>
            <li>
              <span className="time">6 PM</span>
              <span className="detail">Wedding ceremony · pheras &amp; vows</span>
            </li>
            <li>
              <span className="time">8:30 PM</span>
              <span className="detail">Reception · dinner and celebration</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
