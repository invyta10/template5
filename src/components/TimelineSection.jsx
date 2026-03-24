const TimelineSection = () => {
  return (
    <section className="section timeline">
      <h2>Event timeline</h2>
      <div className="timeline-card">
        <div className="timeline-day">
          <h3>August 31st</h3>
          <ul>
            <li>
              <span className="time">10 AM</span>
              <span className="detail">Boat will leave the dock</span>
            </li>
            <li>
              <span className="time">2 PM</span>
              <span className="detail">Return to dock · Towels, light lunch and drinks provided</span>
            </li>
            <li>
              <span className="time">2 PM to 7 PM</span>
              <span className="detail">Get refreshed and ready for the night before!</span>
            </li>
            <li>
              <span className="time">7:15 PM</span>
              <span className="detail">Meet at O&apos;Parruchiano</span>
            </li>
          </ul>
        </div>
        <div className="timeline-day">
          <h3>September 1st</h3>
          <ul>
            <li>
              <span className="time">3:30 PM</span>
              <span className="detail">Shuttles will depart from Piazza Tasso</span>
            </li>
            <li>
              <span className="time">11:45 PM</span>
              <span className="detail">Shuttles will return</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
