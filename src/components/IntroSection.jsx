import { useEffect, useState } from 'react';

const TARGET_DATE = new Date('2026-09-01T00:00:00');

const getTimeLeft = () => {
  const now = new Date();
  const diff = Math.max(TARGET_DATE.getTime() - now.getTime(), 0);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
};

const IntroSection = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <section className="section intro">
      <h2>Dear friends and family!</h2>
      <p>
        As our Udaipur wedding celebration approaches, I wanted to send along a few final
        details and helpful tips to make the trip as smooth and enjoyable as
        possible.
      </p>
      <p>
        From travel logistics to little cultural nuances, this guide covers
        everything you’ll want to know before you take off. Udaipur is ready to
        welcome you!
      </p>
      <div className="countdown">
        <p className="countdown-label">The adventure starts in:</p>
        <div className="countdown-grid">
          <div className="countdown-item">
            <span className="countdown-value">{String(timeLeft.days).padStart(2, '0')}</span>
            <span className="countdown-unit">Days</span>
          </div>
          <div className="countdown-item">
            <span className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="countdown-unit">Hours</span>
          </div>
          <div className="countdown-item">
            <span className="countdown-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="countdown-unit">Minutes</span>
          </div>
          <div className="countdown-item">
            <span className="countdown-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="countdown-unit">Seconds</span>
          </div>
        </div>
      </div>
      <div className="intro-image" />
    </section>
  );
};

export default IntroSection;
