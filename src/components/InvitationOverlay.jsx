const InvitationOverlay = ({ onClose }) => {
  return (
    <div className="invite-overlay" role="dialog" aria-modal="true">
      <div className="invite-backdrop" />
      <div className="invite-card">
        <div className="invite-content">
          <h2>You&apos;re Invited!</h2>
          <p>Join us in making this day unforgettable!</p>
          <button type="button" className="invite-button" onClick={onClose}>
            Discover the details
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvitationOverlay;
